import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import { Toolbar, Tooltip } from "@mui/material";
import styles from "@/components/navbars/navbars.module.scss";
import NavItem from "@/components/navbars/NavItem";
import Icon from "@/components/IconConfig";

import { usePermissions } from "@/app/PermissionsProvider";
import { Permission } from "@/constants/app/permissions";

interface NavEntry {
  label: string;
  href: string;
  icon: React.ReactNode;
  permission?: Permission;
  disabled?: boolean;
}

const navItems: NavEntry[] = [
  {
    label: "Product Orders",
    href: "/productOrder",
    icon: <Icon name="note" size={20} />,
  },
  {
    label: "CF/CO Mapping",
    href: "/cfco",
    icon: <Icon name="workflowSquare" size={20} />,
    permission: Permission.CfCoRead,
  },
  {
    label: "History",
    href: "/history",
    icon: <Icon name="history" size={20} />,
  },
  // {
  //   label: "Help",
  //   // href: "https://app.arcade.software/share/1vgsn03kTPjXnssHYkZ2",
  //   href:'../../',
  //   icon: <Icon name="auditLogs" size={20} />,
  //   disabled: false,
  // },
];

export default function SideNavbar() {
  const { permissionsLoaded, hasPermission } = usePermissions();

  return (
    <Drawer variant="permanent" className={styles.drawer}>
      <Toolbar />
      <List disablePadding className={styles.navList}>
        {navItems.map(({ permission, disabled: explicitDisabled, ...item }) => {
          const isDisabled =
            explicitDisabled ??
            (permission
              ? !permissionsLoaded ||
                !hasPermission(...(permission.split(":") as [string, string]))
              : false);

          const navContent = (
            <span
              style={{
                display: "block",
                cursor: isDisabled ? "not-allowed" : "pointer",
              }}
            >
              <NavItem {...item} disabled={isDisabled} />
            </span>
          );

          return (
            <div key={item.label}>
              {isDisabled ? (
                <Tooltip title="Permission required">{navContent}</Tooltip>
              ) : (
                navContent
              )}
            </div>
          );
        })}
      </List>
    </Drawer>
  );
}
