import PrisingFeature from "./PrisingFeature";


const Prisingcard = ({data}) => {
    const {name, price,description,features} = data;
    return (
        <div className="border-2 border-blue-500 rounded-lg p-4 m-4 text-wrap">
            {/* card content  */}
            <div >
                <h1 className="text-3xl font-bold">{name}</h1>
                <h4 className="text-xl font-bold">{price}</h4>
              
            </div>
            <div className="bg-gray-500 p-4 rounded-lg mt-4">
                <p className="text-lg mb-2">{description}</p>
                {
                    features.map((feature,index) => <PrisingFeature feature={feature} key={index} />)
                }
             
            </div>
        </div>
    );
};

export default Prisingcard;