import Img1 from "../phote/book.jpg";
import Img2 from "../phote/T-shirt.png";
import Img3 from "../phote/наушник.png";
import Img4 from "../phote/apple.png";
import Img5 from "../phote/Шалбар.png";

const productsData = [
  { id: 1, name: 'Книга', price: 500, category: 'Книги',image: Img1 },
  { id: 2, name: 'Футболка', price: 1500, category: 'Одежда',image: Img2 },
  { id: 3, name: 'Наушники', price: 3000, category: 'Электроника',image: Img3 },
  { id: 4, name: 'Штаны', price: 2000, category: 'Одежда',image: Img4 },
  { id: 5, name: 'Телефон', price: 25000, category: 'Электроника',image: Img5 },
];

function Cart({ cart ,removeFromCart }) {
  const total = cart.reduce(
    (sum, product) => sum + product.price,
    0
  );

  return (
    <div className="list">
      <h1>Корзина</h1>

      <div className="card1">
        {cart.map(product => (
          <div className="list1" key={product.id}>
               <img
              src={product.image}
              alt={product.name}
              height={100}
              width={100}
            />
            <h4>{product.name}</h4>
            <p>{product.category}</p>
            <p>{product.price} ₸</p>
             <button onClick={() => removeFromCart(product.id)}>
            Удалить
          </button>
          </div>
        ))}
      </div>

      <h3>Итого: {total} ₸</h3>
      <h3>Товаров: {cart.length}</h3>
    </div>
  );
}

export default Cart;