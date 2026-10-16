export interface MenuItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
    children?: MenuItem[];
    href?: string;
}
