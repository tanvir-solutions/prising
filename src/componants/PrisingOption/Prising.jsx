import { use } from 'react';
import Prisingcard from '../PrisingCard/Prisingcard';


const Prising = ({prisingPromise}) => {
    const prisData = use(prisingPromise);
   

    return (
        <div className="text-center mt-10">
           <h2 className="text-4xl font-bold mb-4">Get Our Membership</h2> 
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 m-4 '>
            {
            prisData.map(data =><Prisingcard data={data}></Prisingcard>)
           }
           </div>
        </div>
    );
};

export default Prising;