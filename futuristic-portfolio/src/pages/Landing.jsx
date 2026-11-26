import Spline from "@splinetool/react-spline";
import { useNavigate } from "react-router-dom";

export default function Landing() {
    const navigate = useNavigate();

    return (
        <div style={{ height: "100vh", width: "100vw", overflow: "hidden" }}>
            <Spline
                scene="https://prod.spline.design/tI1YvuZNyx74Xv6i/scene.splinecode"
                onMouseDown={(e) => {
                    console.log("Clicked object:", e.target.name);
                    if (e.target.name === "EnterButton") {
                        navigate("/home");
                    }
                }}
            />
        </div>
    );
}
