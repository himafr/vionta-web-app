import { useNavigate } from "react-router";

export interface FooterItemsProps {
    title:string,
    link:string
}
const FooterItems : React.FC<{data: FooterItemsProps[]}> =({data}) => {
    const navigate=useNavigate();
    return (
        <div className="text-sm">
            {data.map((item,index)=>(<a key={index} onClick={() => navigate(item.link)} className="block mb-3 hover:underline cursor-pointer">{item.title}</a>))}
        </div>
    )
}

export default FooterItems
