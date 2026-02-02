import { ComponentType } from 'react';

export interface FloatingProductProps {
  icon: ComponentType<{ className?: string }>;
  className?: string;
  delay?: number;
}
