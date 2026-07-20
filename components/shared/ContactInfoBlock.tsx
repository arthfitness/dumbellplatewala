import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/content/site";
import { cn } from "@/lib/utils";
import { WhatsappIcon } from "@/components/shared/SocialIcons";

export default function ContactInfoBlock({
  light = false,
  className = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
}: {
  light?: boolean;
  className?: string;
}) {
  const items = [
    { icon: MapPin, label: "Address", value: site.address.full },
    { icon: Phone, label: "Phone", value: site.phones.join(" / ") },
    { icon: Mail, label: "Email", value: site.email },
    { icon: WhatsappIcon, label: "WhatsApp", value: site.phones[0] },
  ];

  return (
    <div className={cn("grid gap-5", className)}>
      {items.map((item) => (
        <div
          key={item.label}
          className={cn(
            "flex items-start gap-3 rounded-2xl border p-5",
            light ? "border-white/10 bg-white/5" : "border-border bg-surface",
          )}
        >
          <item.icon size={20} className="mt-0.5 shrink-0 text-flame-500" />
          <div>
            <p className={cn("text-xs font-semibold uppercase tracking-widest", light ? "text-white/50" : "text-muted")}>
              {item.label}
            </p>
            <p className={cn("mt-1 text-sm leading-relaxed", light ? "text-white/85" : "text-ink")}>{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
