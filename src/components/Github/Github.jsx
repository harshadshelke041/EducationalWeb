import React, { useEffect, useState } from 'react'

function Github() {
    const [data, setData] = useState({});

    useEffect(() => {
        fetch('https://api.github.com/users/hiteshchoudhary')
            .then(response => response.json())
            .then(data => {
                console.log(data)
                setData(data);
            })
    }, [])

    return (
        <div className='bg-gray-400 p-8 flex flex-col items-center rounded-lg shadow-lg'>
            <div className='text-4xl font-bold text-yellow-300 mb-4'>
            Github Followers: {data.followers !== undefined ? data.followers : "Loading..."}
            </div>
            <img src={data.avatar_url} alt="github pic" width={200}
            className="rounded-full border-4 border-white shadow-md"
            
             />
        </div>
    )
}

export default Github

