import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Box,
  Collapse,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Divider,
  useMediaQuery,
  Theme,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  School as SchoolIcon,
  People as PeopleIcon,
  Book as BookIcon,
  MenuBook as SubjectIcon,
  CalendarMonth as CalendarIcon,
  AccessTime as TimetableIcon,
  Assignment as AssignmentIcon,
  MonetizationOn as FeeIcon,
  LocalLibrary as LibraryIcon,
  Settings as SettingsIcon,
  ExpandLess,
  ExpandMore,
  Person as PersonIcon,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

// Define sidebar width
const DRAWER_WIDTH = 240;
const DRAWER_COLLAPSED_WIDTH = 64;

interface SidebarProps {
  isSidebarOpen: boolean;
  isMobileSidebarOpen: boolean;
  onMobileSidebarClose: () => void;
}

interface MenuItemProps {
  title: string;
  icon: React.ReactNode;
  path: string;
  items?: Array<{ title: string; path: string }>;
  roles?: string[];
}

const Sidebar: React.FC<SidebarProps> = ({
  isSidebarOpen,
  isMobileSidebarOpen,
  onMobileSidebarClose,
}) => {
  const location = useLocation();
  const { user } = useAuth();
  const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'));

  // State for managing sub-menu expansion
  const [openSubMenu, setOpenSubMenu] = React.useState<string | null>(null);

  const handleSubMenuToggle = (name: string) => {
    setOpenSubMenu((prev) => (prev === name ? null : name));
  };

  // Check if the current route is active
  const isRouteActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  // Check if user has permission to see the menu item
  const hasPermission = (roles?: string[]) => {
    if (!roles || roles.length === 0) return true;
    return user && roles.includes(user.role);
  };

  // Menu items configuration
  const menuItems: MenuItemProps[] = [
    {
      title: 'Dashboard',
      icon: <DashboardIcon />,
      path: '/dashboard',
    },
    {
      title: 'Students',
      icon: <SchoolIcon />,
      path: '/students',
      items: [
        { title: 'All Students', path: '/students' },
        { title: 'Add Student', path: '/students/add' },
      ],
    },
    {
      title: 'Staff',
      icon: <PeopleIcon />,
      path: '/staff',
      roles: ['admin'],
      items: [
        { title: 'All Staff', path: '/staff' },
        { title: 'Add Staff', path: '/staff/add' },
      ],
    },
    {
      title: 'Classes',
      icon: <BookIcon />,
      path: '/classes',
    },
    {
      title: 'Subjects',
      icon: <SubjectIcon />,
      path: '/subjects',
    },
    {
      title: 'Attendance',
      icon: <CalendarIcon />,
      path: '/attendance',
    },
    {
      title: 'Exams',
      icon: <AssignmentIcon />,
      path: '/exams',
    },
    {
      title: 'Timetable',
      icon: <TimetableIcon />,
      path: '/timetable',
    },
    {
      title: 'Fees',
      icon: <FeeIcon />,
      path: '/fees',
      roles: ['admin'],
    },
    {
      title: 'Library',
      icon: <LibraryIcon />,
      path: '/library',
    },
    {
      title: 'Profile',
      icon: <PersonIcon />,
      path: '/profile',
    },
    {
      title: 'Settings',
      icon: <SettingsIcon />,
      path: '/settings',
      roles: ['admin'],
    },
  ];

  const renderMenuItems = () => {
    return menuItems.map((item) => {
      if (!hasPermission(item.roles)) return null;

      if (item.items && item.items.length > 0) {
        const isExpanded = openSubMenu === item.title;
        const isActive = isRouteActive(item.path);

        return (
          <React.Fragment key={item.title}>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => handleSubMenuToggle(item.title)}
                sx={{
                  minHeight: 48,
                  justifyContent: isSidebarOpen ? 'initial' : 'center',
                  px: 2.5,
                  bgcolor: isActive ? 'rgba(0, 0, 0, 0.04)' : 'transparent',
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: isSidebarOpen ? 3 : 'auto',
                    justifyContent: 'center',
                    color: isActive ? 'primary.main' : 'inherit',
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                {isSidebarOpen && (
                  <>
                    <ListItemText primary={item.title} />
                    {isExpanded ? <ExpandLess /> : <ExpandMore />}
                  </>
                )}
              </ListItemButton>
            </ListItem>
            <Collapse in={isSidebarOpen && isExpanded} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                {item.items.map((subItem) => (
                  <ListItemButton
                    key={subItem.title}
                    component={NavLink}
                    to={subItem.path}
                    sx={{
                      pl: 4,
                      minHeight: 48,
                      bgcolor: isRouteActive(subItem.path) ? 'rgba(0, 0, 0, 0.04)' : 'transparent',
                    }}
                  >
                    <ListItemText 
                      primary={subItem.title}
                      primaryTypographyProps={{
                        color: isRouteActive(subItem.path) ? 'primary' : 'inherit',
                      }}
                    />
                  </ListItemButton>
                ))}
              </List>
            </Collapse>
          </React.Fragment>
        );
      }

      return (
        <ListItem key={item.title} disablePadding>
          <ListItemButton
            component={NavLink}
            to={item.path}
            sx={{
              minHeight: 48,
              justifyContent: isSidebarOpen ? 'initial' : 'center',
              px: 2.5,
              bgcolor: isRouteActive(item.path) ? 'rgba(0, 0, 0, 0.04)' : 'transparent',
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: isSidebarOpen ? 3 : 'auto',
                justifyContent: 'center',
                color: isRouteActive(item.path) ? 'primary.main' : 'inherit',
              }}
            >
              {item.icon}
            </ListItemIcon>
            {isSidebarOpen && (
              <ListItemText 
                primary={item.title}
                primaryTypographyProps={{
                  color: isRouteActive(item.path) ? 'primary' : 'inherit',
                }} 
              />
            )}
          </ListItemButton>
        </ListItem>
      );
    });
  };

  // Drawer content
  const drawerContent = (
    <>
      <Toolbar>
        {isSidebarOpen && (
          <Typography variant="h6" noWrap component="div">
            School Manager
          </Typography>
        )}
      </Toolbar>
      <Divider />
      <List sx={{ pt: 1 }}>{renderMenuItems()}</List>
    </>
  );

  return (
    <>
      {/* Desktop drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          width: isSidebarOpen ? DRAWER_WIDTH : DRAWER_COLLAPSED_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: isSidebarOpen ? DRAWER_WIDTH : DRAWER_COLLAPSED_WIDTH,
            boxSizing: 'border-box',
            overflowX: 'hidden',
            transition: 'width 225ms cubic-bezier(0.4, 0, 0.6, 1) 0ms',
          },
        }}
        open={isSidebarOpen}
      >
        {drawerContent}
      </Drawer>

      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={isMobileSidebarOpen}
        onClose={onMobileSidebarClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar; 