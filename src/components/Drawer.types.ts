export type DrawerSize = 'sm' | 'md' | 'lg' | 'xl';

export type ActionButton = {
  id: string;
  icon: React.ReactNode;
  label?: string;
  onClick: () => void;
};

export type ActionGroups = {
  primary?: ActionButton[];   // Actions before spacer (e.g., expand, new tab)
  secondary?: ActionButton[];  // Actions after spacer (e.g., pagination)
};

export type FooterButton = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
};

export type DrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  size?: DrawerSize;
  actions?: ActionGroups;
  footer?: {
    visible?: boolean;
    buttons?: FooterButton[];
  };
  children: React.ReactNode;
};
