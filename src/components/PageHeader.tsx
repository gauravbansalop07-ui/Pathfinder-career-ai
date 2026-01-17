import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  backTo?: string;
  children?: React.ReactNode;
  className?: string;
}

export function PageHeader({ 
  title, 
  subtitle, 
  showBack = true, 
  backTo,
  children,
  className 
}: PageHeaderProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (backTo) {
      navigate(backTo);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className={cn("flex items-start gap-4 mb-6", className)}>
      {showBack && (
        <Button
          variant="ghost"
          size="icon"
          onClick={handleBack}
          className="flex-shrink-0 mt-1 hover:bg-primary/10"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
      )}
      <div className="flex-1 min-w-0">
        <h1 className="text-2xl md:text-3xl font-display font-bold">{title}</h1>
        {subtitle && <p className="text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
