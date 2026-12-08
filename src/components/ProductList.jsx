
import Img1 from "../phote/book.jpg";
import Img2 from "../phote/T-shirt.png";
import Img3 from "../phote/наушник.png";
import Img4 from "../phote/apple.png";
import Img5 from "../phote/Шалбар.png";
import "../styles/styles.scss";

const productsData = [
  { id: 1, name: "Книга", price: 500, category: "Книги", image: Img1 },
  { id: 2, name: "Футболка", price: 1500, category: "Одежда", image: Img2 },
  { id: 3, name: "Наушники", price: 3000, category: "Электроника", image: Img3 },
  { id: 4, name: "Телефон", price: 25000, category: "Электроника", image: Img4 },
  { id: 5, name: "Штаны", price: 2000, category: "Одежда", image: Img5 },
];

function Productlist({ addToCart }) {
  return (
    <div className="list">
      <div className="header">
        <h1>Товары</h1>
      </div>

      <div className="card">
        {productsData.map((product) => (
          <div className="list1" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
              height={100}
              width={100}
            />

            <h4 className="text">{product.name}</h4>
            <p className="text1">{product.category}</p>
            <p>{product.price} ₸</p>

            <button onClick={() => addToCart(product)}>
              + добавить в корзину
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Productlist;