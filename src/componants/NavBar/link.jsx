

const Link = ({route}) => {
    return (
        <li className="hover:bg-blue-500 active:bg-blue-500">
            <a href={route.path}>{route.name}</a> 
        </li>
    );
};

export default Link;