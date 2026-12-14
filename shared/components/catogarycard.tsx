
interface Category {
    id: number;
    title: string;
    keyPoint: string;
    image: string;
}

interface CategoryCardProps {
    category: Category;
}


const CategoryCard = ({ category }: CategoryCardProps) => {
    return (
        <div className="relative h-70 w-full md:h-80 overflow-hidden text-white group cursor-pointer ">
            <img src={category.image} alt={category.title} className="h-full w-full object-cover group-hover:scale-[120%] duration-300"
            />
            <img className="absolute  w-full bottom-0 left-0 right-0" src="/img/Container.png" alt="shade" />

            <div className="absolute bottom-4 left-5">
                <p className="sm:mb-2 mb-1 text-2xl sm:text-3xl  font-playfair">
                    {category.title}
                </p>

                <span className="text-[9px] md:text-[10px]">
                    {category.keyPoint}
                </span>
            </div>

        </div>
    );
};

export default CategoryCard;
