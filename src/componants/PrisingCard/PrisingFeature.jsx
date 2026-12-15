import { CircleCheckBig } from "lucide-react";


const PrisingFeature = ({feature}) => {
    return (
        <div>
            <p className=" flex text-sm p-1"><CircleCheckBig className="text-green-500 mr-2" ></CircleCheckBig>{feature}</p>
        </div>
    );
};

export default PrisingFeature;