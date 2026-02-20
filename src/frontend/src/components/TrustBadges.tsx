import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { IMAGES } from '../utils/imageAssets';

export default function TrustBadges() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  const badges = [
    { icon: IMAGES.iconNatural, title: '100% Natural', description: 'Pure organic ingredients' },
    {
      icon: IMAGES.iconNoChemicals,
      title: 'No Chemicals',
      description: 'Free from additives',
    },
    { icon: IMAGES.iconFarmFresh, title: 'Farm Fresh', description: 'Directly from villages' },
    { icon: IMAGES.iconLabTested, title: 'Lab Tested', description: 'Quality assured' },
  ];

  return (
    <section
      ref={ref}
      className={`py-16 bg-muted/30 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {badges.map((badge, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 mx-auto mb-4">
                <img src={badge.icon} alt={badge.title} className="w-full h-full object-contain" />
              </div>
              <h3 className="font-playfair text-lg font-semibold mb-2">{badge.title}</h3>
              <p className="font-poppins text-sm text-muted-foreground">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
