import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [mode, setMode] = useState("signup");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { signup, login } = useAuth();

  function onSubmit(data) {
    setError(null);
    let result;
    if (mode === "signup") {
      result = signup(data.email, data.password);
    } else {
      result = login(data.email, data.password);
    }

    if (result.success) {
      navigate("/");
    } else {
      setError(result.error);
    }
  }

  return (
    <div className="page">
      <div className="auth-container">
        <h1>{mode === "signup" ? "ثبت نام" : "ورود"}</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          {error && <p className="error-message">{error}</p>}
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              ایمیل
            </label>
            <input
              type="email"
              className="form-input"
              id="email"
              {...register("email", { required: "مقدار ایمیل ضروری است." })}
            />
            {errors.email && (
              <span className="form-error">{errors.email.message}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="username">
              رمز عبور
            </label>
            <input
              type="password"
              className="form-input"
              id="username"
              {...register("password", {
                required: "مقدار رمز عبور ضروروی است.",
                minLength: {
                  message: "مقدار کاراکتر کم است.",
                  value: 6,
                },
                maxLength: {
                  message: "مقدار ورودی بیشتر از حد مجاز است.",
                  value: 12,
                },
              })}
            />
            {errors.password && (
              <span className="form-error">{errors.password.message}</span>
            )}
          </div>

          <div className="form-group">
            <button className="btn btn-primary btn-large">
              {mode === "signup" ? "ثبت نام" : "ورود"}
            </button>
          </div>

          {mode === "signup" ? (
            <p className="auth-switch">
              حساب کاربری دارید؟
              <span className="auth-link" onClick={() => setMode("signin")}>
                ورود
              </span>
            </p>
          ) : (
            <p className="auth-switch">
              حساب کاربری ندارید؟
              <span className="auth-link" onClick={() => setMode("signup")}>
                ثبت نام
              </span>
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
