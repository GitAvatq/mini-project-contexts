import { NavLink } from "react-router-dom";
import { BsFillLightbulbFill } from "react-icons/bs";
import { useContext } from "react";
import { toggleThemeContext } from "../../context/ToggleTheme";
import { BsFillLightbulbOffFill } from "react-icons/bs";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";

const Header = () => {
  const { toggleTheme } = useContext(toggleThemeContext);

  const handleTheme = () => {
    toggleTheme();
  };

  const { theme } = useContext(toggleThemeContext);
  document.body.style.backgroundColor = `${
    theme === "light" ? "#fff" : "#1d1f21"
  }`;
  document.body.style.color = `${theme === "light" ? "#1919191" : "#f2f6fc"}`;
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 3, display: "flex", gap: "30px" }}
          >
            Note App
            <NavLink to={"/"}>Главная</NavLink>
            <NavLink to={"/info"}>Информация</NavLink>
            <NavLink to={"/pizza"}>Pizza Shop</NavLink>
            <NavLink to={"/budget"}>Budget</NavLink>
          </Typography>
          <Button color="inherit" onClick={handleTheme}>
            {theme === "light" ? (
              <BsFillLightbulbOffFill className="light" />
            ) : (
              <BsFillLightbulbFill className="light" />
            )}
          </Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Header;
