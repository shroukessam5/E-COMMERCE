
import axios from "axios";
import { useFormik } from "formik"
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from 'yup'
import { userContext } from "../../context/userContext";
export default function Login() {
  let { isLogin, setLogin } = useContext(userContext)
  let [apiError, setError] = useState('');
  let navigate = useNavigate()
  async function handleLogin(formData) {
    console.log('login', formData);

    axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin', formData)
      .then((response) => {
        console.log('response is', response);
        console.log('user data:', response.data.user);

        if (response.data.message === 'success') {
          localStorage.setItem('userToken', response.data.token);
          console.log('full response data:', response.data);
          let tokenParts = response.data.token.split('.');
          let userInfo = JSON.parse(atob(tokenParts[1]));

          console.log('user info from token:', userInfo);

          setLogin(response.data.token);

          navigate('/');
        }
      })
      .catch((error) => {
        console.log('error is: ', error.response?.data?.message);

        setError(error.response?.data?.message || 'Something went wrong');
      });
  }
  let validationSchema = Yup.object({
    email: Yup.string().required('email is required').email('enter valid email'),
    password: Yup.string().required('password is required').matches(/^[A-Z][a-z0-9]{6,8}$/, 'password is not valid'),
  })



  let formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    }
    ,
    validationSchema: validationSchema,
    onSubmit: handleLogin

  })
  return (
    <section className="bg-light py-3 py-md-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
            <div className="card border border-light-subtle rounded-3 shadow">
              <div className="card-body p-3 p-md-4 p-xl-5">
                <div className="text-center mb-3">
                  <h2 className="text-primary fw-bold">Login Now</h2>
                </div>
                <h2 className="fs-6 fw-normal text-center text-secondary mb-4">Enter your details to login</h2>
                {apiError ?
                  <div className="bg-danger-subtle rounded-3">{apiError}</div>
                  : null
                }
                <form onSubmit={formik.handleSubmit}>
                  <div className="row gy-2 overflow-hidden">
                    <div className="col-12">

                    </div>
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="email" className={`form-control ${formik.touched.email && formik.errors.email ? 'is-invalid' : null}`} name="email" value={formik.values.email} id="email" placeholder="name@example.com" required />
                        <label htmlFor="email" className="form-label">Email</label>
                        {
                          formik.touched.email && formik.errors.email ?
                            <div className="text-danger"> {formik.errors.email}</div>
                            : null
                        }
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="password" className={`form-control ${formik.touched.password && formik.errors.password ? 'is-invalid' : null}`} name="password" value={formik.values.password} id="password" placeholder="Password" required />
                        <label htmlFor="password" className="form-label">Password</label>
                        {
                          formik.touched.password && formik.errors.password ?
                            <div className="text-danger"> {formik.errors.password}</div>
                            : null
                        }
                      </div>
                    </div>
                    <div className="col-12">
                    </div>
                    <div className="col-12">
                    </div>
                    <div className="col-12">
                    </div>
                    <div className="col-12">
                      <div className="d-grid my-3">
                        <button className="btn btn-primary btn-lg" type="submit">login</button>
                      </div>
                    </div>

                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
