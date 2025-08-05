import React, { useContext, useEffect, useState } from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import "./PizzaProduct.scss";
import { pizzaContext } from "../../context/PizzaContext";
import { Dialog, DialogActions, DialogContent, TextField } from "@mui/material";

const PizzaProduct = ({
  eachPizza: pizza,
  updatePizza,
  setUpdatePizza,
  getOnePizza,
  onePizza,
}) => {
  const { deletePizza } = useContext(pizzaContext);

  const [editModal, setEditModal] = useState(false);

  const handleDelete = () => {
    deletePizza(pizza.id);
  };

  const handleClose = () => {
    setEditModal(false);
  };

  const handleEdit = () => {
    getOnePizza(onePizza.id, updatePizza);
    setEditModal(false);
    setUpdatePizza({
      id: Date.now(),
      name: "",
      description: "",
      price: 0,
      image: "",
    });
  };

  return (
    <>
      <div className="pizza-container">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            style={{ objectFit: "cover" }}
            component="img"
            alt="green iguana"
            height="240"
            image={pizza.image}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {pizza.name}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {pizza.description}
            </Typography>
          </CardContent>
          <CardActions>
            <Button
              onClick={() => {
                setEditModal(true);
                getOnePizza(pizza.id);
              }}
              size="small"
            >
              Edit
            </Button>
            <Button onClick={handleDelete} size="small">
              Delete
            </Button>
          </CardActions>
        </Card>
      </div>
      <Dialog open={editModal} onClose={handleClose}>
        <DialogContent sx={{ paddingBottom: 0 }}>
          <form>
            <TextField
              value={updatePizza.name}
              autoFocus
              autoComplete="off"
              required
              margin="dense"
              id="name"
              name="name"
              label="name"
              type="text"
              fullWidth
              variant="standard"
              onChange={(e) =>
                setUpdatePizza({ ...updatePizza, name: e.target.value })
              }
            />
            <TextField
              value={updatePizza.price}
              autoFocus
              autoComplete="off"
              required
              margin="dense"
              id="price"
              name="price"
              label="price"
              type="number"
              fullWidth
              variant="standard"
              onChange={(e) =>
                setUpdatePizza({ ...updatePizza, price: e.target.value })
              }
            />
            <TextField
              value={updatePizza.description}
              autoFocus
              autoComplete="off"
              required
              margin="dense"
              id="description"
              name="description"
              label="description"
              type="text"
              fullWidth
              variant="standard"
              onChange={(e) =>
                setUpdatePizza({ ...updatePizza, description: e.target.value })
              }
            />
            <TextField
              value={updatePizza.image}
              autoFocus
              autoComplete="off"
              required
              margin="dense"
              id="name"
              name="image"
              label="Image address"
              type="text"
              fullWidth
              variant="standard"
              onChange={(e) =>
                setUpdatePizza({ ...updatePizza, image: e.target.value })
              }
            />
            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
              <Button onClick={handleEdit}>Save</Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default PizzaProduct;
