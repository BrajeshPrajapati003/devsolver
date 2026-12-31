
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./CTA.css";

import Button from "../../ui/Button/Button";
import { AuthContext } from "../../../context/AuthContext";

const CTA = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  return (
    <section className="cta">
      <div className="container">
        <div className="cta-card">
          <div className="cta-content">
            <span className="cta-tag">
              🚀 Join the Community
            </span>

            <h2>
              Ready to Solve Your
              <br />
              Next Technical Challenge?
            </h2>

            <p>
              Join DevSolver today to ask questions, share knowledge,
              and collaborate with developers from different technologies.
            </p>

            <Button
              text={user ? "Create a Blog" : "Create Free Account"}
              onClick={() =>
                navigate(user ? "/create-blog" : "/signup")
              }
            />
          </div>

          <div className="cta-glow glow-1"></div>
          <div className="cta-glow glow-2"></div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
