import { useEffect, useState } from "react"
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import { useCookieValidation } from '../component/Context_Component/Context';

const LoggedinPage = () => {
    const { setCookieAuthentication } = useCookieValidation();

    const [cookies, removeCookie] = useCookies(['myCookie']);
    const navigate = useNavigate();
    const cookies_token = cookies.jwtoken;
    const logoutHandler = async () => {
        
        try {
            var cookie_token_credential = { "jwtoken": cookies.jwtoken }

            // let data = { "cookies_token": cookies_token };
            // console.log("data", data)
            let url = 'https://auth.ssccglpinnacle.com/logout';
            console.log(url);
            console.log("entering into response")
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(cookie_token_credential),
            });
        } 
        catch (err) {
            console.log('Error fetching data:');
            console.error(err);
        }
        removeCookie("jwtoken");
        setCookieAuthentication(false);
        navigate('/')










    }





    return (
        <div>
            <h1>Welcome to the Logged In page....</h1>
            <button onClick={logoutHandler}>LogOut</button>
        </div>
    )
}

export default LoggedinPage
