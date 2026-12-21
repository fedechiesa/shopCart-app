import PropTypes from 'prop-types';
import { useContext, useState, useEffect } from 'react';
import '../styles/CardComponent.css'
import { CartContext } from '../context/CartContext';


export const CardComponent = ({ id, image, title, description, price, handlerAdd, handlerRemove }) => {

    const { shoppingList } = useContext(CartContext)

    const [added, setAdded] = useState(false)

    const addProduct = () => {
        handlerAdd()
        setAdded(true)
    }
    const removeProduct = () => {
        handlerRemove()
        setAdded(false)
    }

    useEffect(() => {
        setAdded(shoppingList.some(product => product.id == id))
    }, [shoppingList, id])


    return (
        <div className="card">

            <img src={image} alt={title} className="card-image" />

            <div className="card-content">
                <h3 className="card-title">{title}</h3>
                <p className="card-description">{description}</p>
                <p className="card-price">{price}</p>

                {
                    added
                        ? <button
                            type="button"
                            className="remove-button"
                            onClick={removeProduct}
                        >
                            Quitar del Carrito
                        </button>
                        : <button
                            type="button"
                            className="add-button"
                            onClick={addProduct}
                        >
                            Agregar al Carrito
                        </button>
                }

            </div>

        </div>
    )
}

CardComponent.propTypes = {
    id: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    handlerAdd: PropTypes.func.isRequired,
    handlerRemove: PropTypes.func.isRequired,
  };