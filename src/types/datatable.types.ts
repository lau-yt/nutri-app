export interface TableAction<T> {
  label: string;
  icon?: string;
  command?: (data: T) => void;
}
