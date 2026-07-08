import { createContext, useContext, useEffect } from "react";
import { useState } from "react";
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(localStorage.getItem("token"));
    const [user, setUser] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [courses, setCourses] = useState([]);
    const [cartCount, setCartCount] = useState(localStorage.getItem("cartCount") || 0);
    const [cartItems, setCartItems] = useState(localStorage.getItem("cartItems") ? JSON.parse(localStorage.getItem("cartItems")) : []);
    const authorizationToken = `Bearer ${token}`;

    const storeTokeninLS = (serverToken) => {
        setToken(serverToken);
        return localStorage.setItem("token", serverToken);
    };

    let isLoggedIn = !!token;

    const LogoutUser = () => {
        setToken("");
        setCartItems([]);
        setCartCount(0);
        localStorage.removeItem("token");
        localStorage.removeItem("cartItems");
        localStorage.removeItem("cartCount");
    };

    // JWT AUTHENTICATION -  to get current user login data

    const userAuthentication = async () => {
        try {
            setIsLoading(true);
            const response = await fetch("http://localhost:5000/api/auth/user", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (response.ok) {
                const data = await response.json();
                setUser(data.userData);
                setIsLoading(false);
            }
            else {
                setIsLoading(false);
            }
        } catch (error) {
            console.log("Error fetching userdata");
        }
    }

    const getCourses = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/data/course", {
                method: "GET",
            });

            if (response.ok) {
                const data = await response.json();
                setCourses(data.msg);
            }
        } catch (error) {
            console.log(` courses frontend error ${error}`);
        }
    };

    const addToCart = (course) => {
        const existingItem = cartItems.find(item => item.courseId === course.courseId);
        if (!existingItem) {
            const updatedCartItems = [...cartItems, course];
            setCartItems(updatedCartItems);
            setCartCount(updatedCartItems.length);
            localStorage.setItem("cartItems", JSON.stringify(updatedCartItems));
            localStorage.setItem("cartCount", updatedCartItems.length);
        }
    };

    useEffect(() => {
        userAuthentication();
        getCourses();
    }, []);
    //tackling logout functionality
    return (<AuthContext.Provider value={{ storeTokeninLS, isLoggedIn, LogoutUser, token, user, courses, authorizationToken, isLoading, cartCount, cartItems, addToCart }}>
        {children}
    </AuthContext.Provider>);
};

export const useAuth = () => {
    const authContextValue = useContext(AuthContext);
    if (!authContextValue) {
        throw new Error("useAuth used outside of the Provider");
    }
    return authContextValue;
};