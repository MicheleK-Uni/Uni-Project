import {
  BedDouble,
  Bike,
  BookOpen,
  Briefcase,
  Building2,
  CheckSquare,
  Compass,
  FileText,
  FolderOpen,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Languages,
  MapPin,
  Plug,
  ShoppingBag,
  Sofa,
  Store,
  Ticket,
  TrainFront,
  Wifi,
} from 'lucide-react';
import { PersonaId } from '../types/models';

export function GuideCategoryIcon({ categoryId, className = 'w-5 h-5' }: { categoryId: string; className?: string }) {
  switch (categoryId) {
    case 'housing':
      return <Building2 className={className} aria-hidden="true" />;
    case 'documents':
      return <FileText className={className} aria-hidden="true" />;
    case 'transport':
      return <TrainFront className={className} aria-hidden="true" />;
    case 'banking':
      return <Landmark className={className} aria-hidden="true" />;
    case 'health':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'utilities':
      return <Wifi className={className} aria-hidden="true" />;
    case 'everyday':
      return <Store className={className} aria-hidden="true" />;
    case 'jobs-study':
      return <Briefcase className={className} aria-hidden="true" />;
    default:
      return <Compass className={className} aria-hidden="true" />;
  }
}

export function PersonaIcon({ personaId, className = 'w-5 h-5' }: { personaId: PersonaId; className?: string }) {
  switch (personaId) {
    case PersonaId.STUDENTS:
      return <GraduationCap className={className} aria-hidden="true" />;
    case PersonaId.PROFESSIONALS:
      return <Briefcase className={className} aria-hidden="true" />;
    case PersonaId.FAMILIES:
      return <Home className={className} aria-hidden="true" />;
    case PersonaId.RECENT_RESIDENTS:
      return <Compass className={className} aria-hidden="true" />;
  }
}

export function ProductIcon({ productId, className = 'w-5 h-5' }: { productId: string; className?: string }) {
  switch (productId) {
    case 'bedding-starter':
      return <BedDouble className={className} aria-hidden="true" />;
    case 'power-adapter-kit':
      return <Plug className={className} aria-hidden="true" />;
    case 'admin-organizer':
      return <FolderOpen className={className} aria-hidden="true" />;
    case 'worms-rain-kit':
      return <Bike className={className} aria-hidden="true" />;
    case 'starter-furniture-package':
      return <Sofa className={className} aria-hidden="true" />;
    case 'complete-connectivity-package':
      return <Wifi className={className} aria-hidden="true" />;
    case 'translation-interpreting-service':
      return <Languages className={className} aria-hidden="true" />;
    case 'deutschlandticket':
      return <Ticket className={className} aria-hidden="true" />;
    default:
      return <ShoppingBag className={className} aria-hidden="true" />;
  }
}

export { BookOpen, CheckSquare, Home, MapPin, ShoppingBag };
