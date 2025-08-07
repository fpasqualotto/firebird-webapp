import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Drawer, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import {
  Home as HomeIcon,
  Support as SupportIcon,
  Person as ProfileIcon,
  Article as EditorialIcon,
  Info as AboutIcon,
  ExitToApp as LogoutIcon
} from '@mui/icons-material';

const Navbar = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          backgroundColor: '#1e293b',
          color: 'white'
        },
      }}
    >
      <List>
        <ListItem button component={Link} to="/home">
          <ListItemIcon><HomeIcon sx={{ color: 'white' }} /></ListItemIcon>
          <ListItemText primary="Home" />
        </ListItem>
        <ListItem button component={Link} to="/suporte">
          <ListItemIcon><SupportIcon sx={{ color: 'white' }} /></ListItemIcon>
          <ListItemText primary="Suporte" />
        </ListItem>
        <ListItem button component={Link} to="/profile">
          <ListItemIcon><ProfileIcon sx={{ color: 'white' }} /></ListItemIcon>
          <ListItemText primary="Profile" />
        </ListItem>
        <ListItem button component={Link} to="/editorial">
          <ListItemIcon><EditorialIcon sx={{ color: 'white' }} /></ListItemIcon>
          <ListItemText primary="Editorial" />
        </ListItem>
        <ListItem button component={Link} to="/about">
          <ListItemIcon><AboutIcon sx={{ color: 'white' }} /></ListItemIcon>
          <ListItemText primary="About" />
        </ListItem>
        <ListItem button onClick={logout}>
          <ListItemIcon><LogoutIcon sx={{ color: 'white' }} /></ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Navbar;