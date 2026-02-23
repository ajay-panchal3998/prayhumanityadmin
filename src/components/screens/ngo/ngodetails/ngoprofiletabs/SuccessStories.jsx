import React, { useEffect, useState } from 'react'
import { getSuccessStories } from '../../../../helper/CallApis';
import StoryCard from '../custom/StoryCard';
import { useNavigate } from 'react-router-dom';

const SuccessStories = ({
    ngoId
}) => {
    const navigate = useNavigate();
    const [formdata, setformdata] = useState([]);
    useEffect(() => {
        (async () => {
            setformdata((await getSuccessStories(navigate)).filter((story) => story.ngo_id === ngoId));
        })();
    }, []);
    return (
        <div className='w-full md:px-7 md:py-5 ' >
            <div className='w-full flex items-center justify-center flex-wrap gap-4 '>
                {formdata.map((story) => (<StoryCard data={story} />))}
            </div>
        </div>
    )
}

export default SuccessStories