import { 
  Building2, 
  Coffee, 
  Stethoscope, 
  ShoppingCart, 
  Laptop, 
  Briefcase, 
  Scissors, 
  Utensils, 
  Factory, 
  GraduationCap, 
  Dumbbell, 
  Wrench,
  Hotel
} from "lucide-react";

export default function BackgroundPattern() {
  // A predefined list of icons representing different industries, with well-spaced, non-congested positions.
  const icons = [
    { Icon: Building2, top: "12%", left: "15%", rotate: "-12deg", size: 48 },
    { Icon: Coffee, top: "20%", left: "75%", rotate: "15deg", size: 40 },
    { Icon: Stethoscope, top: "45%", left: "8%", rotate: "8deg", size: 56 },
    { Icon: ShoppingCart, top: "35%", left: "85%", rotate: "-15deg", size: 44 },
    { Icon: Laptop, top: "70%", left: "12%", rotate: "20deg", size: 52 },
    { Icon: Factory, top: "65%", left: "82%", rotate: "-8deg", size: 48 },
    { Icon: GraduationCap, top: "15%", left: "45%", rotate: "5deg", size: 64 },
    { Icon: Dumbbell, top: "85%", left: "40%", rotate: "-20deg", size: 40 },
    { Icon: Scissors, top: "50%", left: "55%", rotate: "30deg", size: 36 },
    { Icon: Utensils, top: "80%", left: "65%", rotate: "-10deg", size: 48 },
    { Icon: Briefcase, top: "30%", left: "30%", rotate: "-5deg", size: 40 },
    { Icon: Wrench, top: "60%", left: "28%", rotate: "15deg", size: 44 },
    { Icon: Hotel, top: "90%", left: "20%", rotate: "-5deg", size: 50 },
  ];

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none bg-slate-50 overflow-hidden">
      {/* Industry Icons Pattern */}
      {icons.map((item, index) => {
        const { Icon, top, left, rotate, size } = item;
        return (
          <div
            key={index}
            className="absolute text-slate-900 opacity-[0.03] transition-transform duration-1000 ease-in-out"
            style={{
              top,
              left,
              transform: `rotate(${rotate})`,
            }}
          >
            <Icon size={size} strokeWidth={1.5} />
          </div>
        );
      })}

      {/* Very faint background color blobs to keep it looking premium but not overwhelming */}
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-500/5 blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-500/5 blur-[100px]" />
      
      {/* Subtle gradient overlay to fade edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50/80" />
    </div>
  );
}
