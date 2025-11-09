import FooterItems from "./FooterItems"

const Footer : React.FC =()=> {
    return (
        <div className="w-full bg-black  text-white">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-4 gap-2 "> 
                <div>
                    <h4 className="font-bold  mb-2">Company</h4>
                    <FooterItems data={[{ title: "About Us", link: "/about" },{ title: "Contact", link: "/contact" },
                    { title: "Privacy Policy", link: "/privacy" },
                    { title: "Terms of Service", link: "/terms" }
                ]} />
                 </div>
            <div>d</div>
            <div>d</div>
            <div>d</div>
            </div>
            <p className="text-center py-4">© 2024 My Company. All rights reserved.</p>
        </div>
    )
}

export default Footer
