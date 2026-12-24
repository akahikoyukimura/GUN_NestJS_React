## run the project (both fron and back)

npm run dev

## project
- Order service:
Owns the customer's order, products, order total and order status.

- Shipping service:
Owns shipment creation, carrier assignment, tracking, delivery attempts, delivery failures and cash collection confirmation.



## info 
```
Request
   ↓
Middleware      → "Do something before Nest handles the request"
   ↓
Guard           → "Am I allowed to access this route?"
   ↓
Interceptor     → "Do something before/after the controller"
   ↓
Pipe            → "Is/transform this input valid?"
   ↓
Controller
   ↓
Interceptor      → "Process the response"
   ↓
Response
```

## Zod --- form validation ---
- **step 1** : 
create form schema : 
```export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
});
```
- **step 2** : 
build custom hook to initialize zod on the form : 
```export const useLoginForm = () => {
  return useForm({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {email: ""},
  });
};
```
- **step 3** :
-call to custom hook on the form page:
```
const {register, handleSubmit, formState: { errors, isSubmitting },} = useLoginForm();
```
-use handleSubmit to execute validation before calling the api
```
<form  onSubmit={handleSubmit(HandleLogin)}>
```
-use register to update and handle value validation (no need to use onClick and {value}) :
```
<input type="email"
// value={email}
// onChange={(e) => setEmail(e.target.value)}
{...register("email")}/>
```

- **step 4** :
show error :
```
 {errors.email && ({errors.email.message})}
 ```

## .env
all variables should start with "REACT_APP_"

## Axios configuration 
- **step 1** : create axios 
```
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  credentials: "include"
});

```
- **step 2** : create Api service that call axios and get data
```
export const login = async (data) => {
  try {const response = await api.post("/auth/login", data);
    return response.data;
  } catch (error) {
    throw error; // throw handleApiError(error); (custom error handler)
  }
};
```
- **step 3** : call the serive to haandle data 
```
const HandleLogin = async (e) => {
    try {
       const data = await login(e);
      navigate("/about");
    } catch (error) {
        setError(error);
    }
  };
```

## Toast && Loading
- use useCallback function to avoid creating a new reference and refreshing the parent each time caller
```
  const showToast = useCallback((type, message) => {
    setToast({type,message,});
  }, []);
```
## Redux 
user click -> action: dispatch() -> reducer : update state -> store : store the new state -> useSeector() to get the new sate

1. create store :
```
const store = configureStore({
    reducer: rootReducers,

})

with 

const rootReducers = combineReducers({
    handleCart, // here to add all your reducers - no slices
})
```
2. Connect Redux to React : index.js
```
<Provider store={store}>
            <App />
        </Provider>
```
3. Use Redux inside a component
```
  const addProduct = (product) => {
    dispatch(addCart(product));
  };
```
4. create action :
```
export const addCart = (product) =>{
    return {
        type:"ADDITEM",
        payload:product
    }
}
```
5. useSelector to read from store
```
const state = useSelector((state) => state.handleCart);
```
6. get totalItem in cart icon : use .reduce() function
```
  const totalItems = cart.reduce(
    (total, product) => total + product.qty,
    0
  );
```


