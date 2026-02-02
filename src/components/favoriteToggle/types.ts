export type FavoriteToggleProps = {
  onChange?: (
    event: React.ChangeEvent<HTMLInputElement>,
    checked: boolean
  ) => void;
  checked: boolean;
  size?: 'inherit' | 'large' | 'medium' | 'small';
};
