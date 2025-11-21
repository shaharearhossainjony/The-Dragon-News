import React from 'react';
import { Link } from 'react-router';

const NewsDetailsCard = ({ news }) => {
    // console.log(news);
    const { id, title } = news;
    // console.log(id, title);

    return (
        <div>
            <title>{title}</title>
        <img className='w-full h-[400px] object-cover' src={news.image_url}></img>
        <h2 className='font-bold text-2xl hover:underline py-5'>{title}</h2>
            <div>{news.details}</div>
            <Link to={`/category/${news.category_id}`} className='btn btn-secondary mt-5'>All news in this category</Link>
      </div>
    );
};

export default NewsDetailsCard;