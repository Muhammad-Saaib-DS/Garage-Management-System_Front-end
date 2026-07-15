import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Wrench, Lock } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { login } from "../features/auth/authSlice";
import "./LoginPage.css";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { status, error } = useAppSelector((state) => state.auth);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = await dispatch(login({ username, password }));
    if (login.fulfilled.match(result)) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-card__brand">
          <span className="login-card__brand-icon">
            <Wrench size={18} strokeWidth={2.5} />
          </span>
          <span>GMS Garage Manager</span>
        </div>

        <h1 className="login-card__title">Admin login</h1>
        <p className="login-card__subtitle">Sign in to manage owners, vehicles, and services.</p>

        <form onSubmit={handleSubmit}>
          <div className="entity-form__field">
            <label className="entity-form__label">Username</label>
            <input
              className="entity-form__input"
              type="text"
              required
              autoFocus
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="entity-form__field">
            <label className="entity-form__label">Password</label>
            <input
              className="entity-form__input"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <div className="entity-form__error">{error}</div>}

          <button type="submit" className="login-card__submit" disabled={status === "loading"}>
            <Lock size={15} />
            {status === "loading" ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}