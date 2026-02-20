import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Nat8 "mo:core/Nat8";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Timer "mo:core/Timer";
import Nat64 "mo:core/Nat64";
import Principal "mo:core/Principal";
import MixinStorage "blob-storage/Mixin";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  include MixinStorage();

  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
    email : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public type Product = {
    id : Nat;
    name : Text;
    category : Text;
    price : Float;
    description : Text;
    image : Text;
    isFeatured : Bool;
  };

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };

  public type CartItem = {
    productId : Nat;
    quantity : Nat;
    price : Float;
  };

  public type Order = {
    id : Nat;
    items : [CartItem];
    total : Float;
    status : Text;
    timestamp : Int;
  };

  public type ContactSubmission = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Int;
  };

  module ContactSubmission {
    public func compare(c1 : ContactSubmission, c2 : ContactSubmission) : Order.Order {
      if (c1.timestamp < c2.timestamp) { return #less };
      if (c1.timestamp > c2.timestamp) { return #greater };
      #equal;
    };

    public func compareByNewestFirst(c1 : ContactSubmission, c2 : ContactSubmission) : Order.Order {
      switch (compare(c1, c2)) {
        case (#less) { #greater };
        case (#greater) { #less };
        case (#equal) { #equal };
      };
    };
  };

  public type NewsletterSubscription = {
    email : Text;
    timestamp : Int;
  };

  module NewsletterSubscription {
    public func compare(n1 : NewsletterSubscription, n2 : NewsletterSubscription) : Order.Order {
      Text.compare(n1.email, n2.email);
    };
  };

  public type ShoppingCart = [CartItem];

  let products = Map.fromIter<Nat, Product>(
    [
      (
        1,
        {
          id = 1;
          name = "Pure A2 Cow Ghee";
          category = "Dairy";
          price = 800.0;
          description = "Traditional hand-churned ghee from indigenous A2 cows.";
          image = "a2-cow-ghee.jpg";
          isFeatured = true;
        },
      ),
      (
        2,
        {
          id = 2;
          name = "Neyyodialu";
          category = "Dairy";
          price = 350.0;
          description = "Organic clarified butter made from grass-fed cow's milk.";
          image = "neyyodialu.jpg";
          isFeatured = false;
        },
      ),
      (
        3,
        {
          id = 3;
          name = "Pindodalu";
          category = "Dairy";
          price = 200.0;
          description = "Traditional Indian sweet made from pure cow ghee and jaggery.";
          image = "pindodalu.jpg";
          isFeatured = false;
        },
      ),
      (
        4,
        {
          id = 4;
          name = "Organic Honey";
          category = "Sweeteners";
          price = 500.0;
          description = "Raw, unprocessed honey collected from wild beehives.";
          image = "organic-honey.jpg";
          isFeatured = true;
        },
      ),
      (
        5,
        {
          id = 5;
          name = "Turmeric Powder";
          category = "Spices";
          price = 150.0;
          description = "Pure organic turmeric powder with high curcumin content.";
          image = "turmeric-powder.jpg";
          isFeatured = false;
        },
      ),
    ].values()
  );

  let shoppingCarts = Map.empty<Principal, List.List<CartItem>>();
  let orders = Map.empty<Principal, List.List<Order>>();
  let newsletterSubscriptions = Map.empty<Text, NewsletterSubscription>();

  let contactSubmissions = List.empty<ContactSubmission>();

  public type CartTotals = {
    subtotal : Float;
    tax : Float;
    deliveryFee : Float;
    total : Float;
  };

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Product Catalog - Public access (including guests)
  public query ({ caller }) func getProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query ({ caller }) func getFeaturedProducts() : async [Product] {
    products.values().toArray().filter(func(p) { p.isFeatured }).sort();
  };

  public query ({ caller }) func getProduct(productId : Nat) : async ?Product {
    products.get(productId);
  };

  // Cart Management - User-only (authenticated users, not guests)
  public query ({ caller }) func getCart() : async ShoppingCart {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access cart");
    };
    let cart = switch (shoppingCarts.get(caller)) {
      case (?existingCart) { existingCart };
      case (null) { List.empty<CartItem>() };
    };
    cart.toArray();
  };

  public shared ({ caller }) func addToCart(productId : Nat, quantity : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add to cart");
    };
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        let cart = switch (shoppingCarts.get(caller)) {
          case (null) { List.empty<CartItem>() };
          case (?existingCart) { existingCart };
        };

        var existing = false;

        cart.forEach(
          func(item) {
            if (item.productId == productId) {
              existing := true;
            };
          }
        );

        if (not existing) {
          let cartItem = {
            productId;
            quantity;
            price = product.price;
          };
          cart.add(cartItem);
          shoppingCarts.add(caller, cart);
        };
      };
    };
  };

  public query ({ caller }) func calculateCartTotals() : async CartTotals {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can calculate cart totals");
    };
    let cart = switch (shoppingCarts.get(caller)) {
      case (?existingCart) { existingCart };
      case (null) { List.empty<CartItem>() };
    };

    var subtotal = 0.0;

    cart.forEach(func(item) {
      subtotal += item.price * item.quantity.toFloat();
    });

    let tax = subtotal * 0.05;
    let deliveryFee = 50.0;
    let total = subtotal + tax + deliveryFee;

    {
      subtotal;
      tax;
      deliveryFee;
      total;
    };
  };

  public shared ({ caller }) func clearCart() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can clear cart");
    };
    shoppingCarts.remove(caller);
  };

  // Contact Form - Submit: Public, View: Admin-only
  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async () {
    // Anyone including guests can submit contact forms
    let submission = {
      name;
      email;
      message;
      timestamp = Time.now();
    };

    contactSubmissions.add(submission);
  };

  public query ({ caller }) func getContactSubmissions() : async [ContactSubmission] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view contact submissions");
    };
    contactSubmissions.toArray().sort(ContactSubmission.compareByNewestFirst);
  };

  // Newsletter - Subscribe: Public, View: Admin-only
  public shared ({ caller }) func subscribeToNewsletter(email : Text) : async () {
    // Anyone including guests can subscribe to newsletter
    let subscription = {
      email;
      timestamp = Time.now();
    };
    newsletterSubscriptions.add(email, subscription);
  };

  public query ({ caller }) func getNewsletterSubscriptions() : async [NewsletterSubscription] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view newsletter subscriptions");
    };
    newsletterSubscriptions.values().toArray().sort();
  };
};
