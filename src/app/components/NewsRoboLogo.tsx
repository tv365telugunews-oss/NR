import logoImage from 'figma:asset/f6e43e48ffdec08f73aadebe066079583f0452c1.png';

export function NewsRoboLogo({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <div className={`${className} rounded-full bg-[#D32F2F] shadow-lg flex items-center justify-center overflow-hidden p-1.5`}>
      <img 
        src={logoImage} 
        alt="NEWS ROBO Logo" 
        className="w-full h-full object-contain"
      />
    </div>
  );
}
