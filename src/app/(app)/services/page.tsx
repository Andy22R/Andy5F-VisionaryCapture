import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clapperboard, Camera, Bot, Video, Wand2, Wind } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: Clapperboard,
    title: "Videografi",
    description: "Produksi video profesional untuk berbagai kebutuhan, mulai dari acara, profil perusahaan, hingga konten media sosial.",
  },
  {
    icon: Camera,
    title: "Fotografi",
    description: "Sesi foto berkualitas tinggi untuk potret, produk, acara, dan lainnya dengan sentuhan artistik.",
  },
  {
    icon: Wind,
    title: "Drone Photo & Video",
    description: "Pengambilan gambar udara sinematik yang menakjubkan untuk memberikan perspektif unik pada proyek Anda.",
  },
  {
    icon: Wand2,
    title: "AI Video Enhancement",
    description: "Meningkatkan kualitas video Anda secara otomatis dengan AI, termasuk peningkatan resolusi, warna, and stabilisasi.",
  },
  {
    icon: Bot,
    title: "AI Content Generator",
    description: "Menghasilkan ide konten, skrip, dan storyboard kreatif menggunakan kekuatan kecerdasan buatan.",
  },
  {
    icon: Video,
    title: "Video Editing",
    description: "Jasa editing video profesional untuk mengubah rekaman mentah Anda menjadi sebuah karya yang menarik.",
  },
];

export default function ServicesPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">Our Services</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Discover how we can bring your vision to life.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Card key={service.title} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{service.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
