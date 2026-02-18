import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center gap-8 py-16 text-center">
      <h1 className="text-5xl font-bold text-gray-900">
        Вкусная еда,<br />
        <span className="text-orange-500">с доставкой к вам</span>
      </h1>
      <p className="max-w-lg text-lg text-gray-600">
        Выберите блюда из нашего меню, оформите заказ и наслаждайтесь свежими
        блюдами с доставкой до двери. Оплата наличными или картой при получении.
      </p>
      <Link
        to="/menu"
        className="rounded-lg bg-orange-500 px-8 py-3 text-lg font-semibold text-white shadow hover:bg-orange-600"
      >
        Заказать сейчас
      </Link>
    </div>
  );
}
