import React, { useContext, useEffect, useState } from "react";
import { pizzaContext } from "../../context/PizzaContext";
import PizzaProduct from "./PizzaProduct";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  TextField,
} from "@mui/material";

const Pizza = () => {
  const [isModal, setIsModal] = useState(false);
  const { pizza, addPizza, getPizza, onePizza, getOnePizza } =useContext(pizzaContext);
  const [newPizza, setNewPizza] = useState({
    id: Date.now(),
    name: "",
    description: "",
    price: 0,
    image: "",
  });
  const [updatePizza, setUpdatePizza] = useState({
    id: Date.now(),
    name: "",
    description: "",
    price: 0,
    image: "",
  });

  useEffect(() => {
    getPizza();
    setUpdatePizza({
      id: onePizza?.id || "",
      name: onePizza?.name || "",
      description: onePizza?.description || "",
      price: onePizza?.price || "",
      image: onePizza?.image || "",
    });
  }, [onePizza]);

  const handleClose = () => {
    setIsModal(false);
  };

  const handleAdd = () => {
    addPizza(newPizza);
    setIsModal(false);
    setNewPizza({
      id: Date.now(),
      name: "",
      description: "",
      price: 0,
      image: "",
    });
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          margin: "50px auto",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        <Button
          style={{ position: "absolute", top: 14 + "%", right: 3 + "%" }}
          variant="contained"
          size="large"
          onClick={() => setIsModal(true)}
        >
          Add Pizza
        </Button>
        {pizza.map((el) => (
          <PizzaProduct
            key={el.id}
            eachPizza={el}
            setNewPizza={setNewPizza}
            newPizza={newPizza}
            getOnePizza={getOnePizza}
            updatePizza={updatePizza}
            setUpdatePizza={setUpdatePizza}
            onePizza={onePizza}
          />
        ))}
      </div>
      <Dialog open={isModal} onClose={handleClose}>
        <DialogContent sx={{ paddingBottom: 0 }}>
          <form>
            <TextField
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
              OnChange={(e) =>
                setNewPizza({ ...newPizza, name: e.target.value })
              }
            />
            <TextField
              autoFocus
              autoComplete="off"
              required
              margin="dense"
              id="name"
              name="price"
              label="Price"
              type="number"
              fullWidth
              variant="standard"
              OnChange={(e) =>
                setNewPizza({ ...newPizza, price: e.target.value })
              }
            />
            <TextField
              autoFocus
              autoComplete="off"
              required
              margin="dense"
              id="name"
              name="description"
              label="description"
              type="text"
              fullWidth
              variant="standard"
              OnChange={(e) =>
                setNewPizza({ ...newPizza, description: e.target.value })
              }
            />
            <TextField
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
              OnChange={(e) =>
                setNewPizza({ ...newPizza, image: e.target.value })
              }
            />
            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
              <Button onClick={handleAdd}>Save</Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Pizza;
