import { useState,useContext } from 'react';

import {Box,TextField,Button,styled,Typography} from '@mui/material';
import {API} from '../../service/api.js'
import { DataContext } from '../../context/DataProvider.jsx';
import { useNavigate } from 'react-router-dom';
const Component=styled(Box)`
    width: 400px;
    margin:auto ;
    box-shadow: 5px 2px 5px 2px rgb(0 0 0/ 0.6);
`
//img variable hai isliye string me aayega aurb uske baad ek object pass karenge isliye usme , use hoga ; nhi
const Image=styled('img')({
    width: 100,
    margin:'auto',
    display:'flex',
    padding:'50px 0 0 0'
})
// margin auto ->flex ke saath hi kaam krta hai

const Error=styled(Typography)`
    font-size:10px;
    color:#ff6161;
    line-height:0;
    margin-top:10px;
    font-weight:600;
`
const Wrapper=styled(Box)`
    padding: 25px 35px;
    display:flex;
    flex:1;
    flex-direction: column;
    & > div,& >button, &>p{
        margin-top: 20px;
    }
`
// button,div use higa na kki textfilds,Button 
// normal html tags use honge na ki material ui wale 
// &>div parent se child ke css ko change kiya 
// & means current element
// & >div means all direct div children
// &> button means all direct button children

const LoginButton=styled(Button)`
    text-transform:none;
    background: #FB641B;
    color: #fff;
    height: 48px;
    border-radius: 2px;
` 

const SignupButton=styled(Button)`
    text-transform:none;
    background: #fff;
    color: #2874f0;
    height: 48px;
    border-radius: 2px;
    box-shadow: 0 2px 4px 0 rgb(0 0 0/ 20%);
`
const Text=styled(Typography)`
    color:#878787;
    font-size: 16px;
`

const loginInitialValues={
    username:'',
    password:''
}

const signupInitialValues={
    name: '',
    username: '',
    password: ''
}





// material-ui->hamesha upercase leters dega usko overwrite krna padega
// object ke andar camelcase likhte hai (not highfan based)
const Login=({isUserAuthenticated})=>{

    const imageURL = 'https://www.sesta.it/wp-content/uploads/2021/03/logo-blog-sesta-trasparente.png';
    const [account,toggleAccount]=useState('login');
    const [signup,setSignup]=useState(signupInitialValues);
    const [error,seterror]=useState('');
    const [login,setlogin]=useState(loginInitialValues);
    const {setAccount}=useContext(DataContext)
    const navigate=useNavigate();

    const togglesignup=()=>{
        account=='signup' ? toggleAccount('login') :toggleAccount('signup')
    }

    const onInputChange=(e)=>{
        setSignup({...signup,[e.target.name]:e.target.value})
    }

    const signupUser=async()=>{
        let response=await API.userSignup(signup);
        if(response.isSuccess){
            seterror('');
            setSignup(signupInitialValues);
            toggleAccount('login')
        }
        else{
            seterror('something went wrong')
        }
    }

    const onValueChange=(e)=>{
        setlogin({ ...login,[e.target.name]:e.target.value})
    }

    const loginUser=async()=>{
        let response=await API.userLogin(login);
        if(response.isSuccess){
            seterror('');
            sessionStorage.setItem('accessToken',`Bearer ${response.data.accessToken}`);
            sessionStorage.setItem('refreshToken',`Bearer ${response.data.refreshToken}`);
            //name
            //username
            isUserAuthenticated(true);
            setAccount({username:response.data.username,name:response.data.name})
            navigate('/');

        }else{
            seterror('Something went wrong')
        }
    }

    return (
        //<div>Hello from div</div>,
        <Component>
            <Box>
                <Image src={imageURL} alt ="LOGIN"/>
                {
                    account==='login' ?
                
                <Wrapper>
                    <TextField variant="standard" value={login.username} name="username" onChange={(e)=>onValueChange(e)} label="Enter username"/>
                    <TextField variant="standard" value={login.password} name="password" onChange={(e)=>onValueChange(e)} label="Enter password"/>
                    <LoginButton variant="contained" onClick={()=>loginUser()}>Login</LoginButton>
                    <Text style={{textAlign :'center'}}>
                        OR
                    </Text>
                    <SignupButton onClick={()=>{
                        togglesignup();
                    }}>Create an account</SignupButton>
                </Wrapper>
                :
                <Wrapper>
                    <TextField variant="standard" onChange={(e)=>onInputChange(e)} name="name" label="Enter Name"/>
                    <TextField variant="standard" onChange={(e)=>onInputChange(e)} name="username" label="Enter Userame"/>
                    <TextField variant="standard" onChange={(e)=>onInputChange(e)} name="password" label="Enter password"/>
                    {error && <Error>{error}</Error>}
                    <SignupButton onClick={()=>signupUser()}>SignUp</SignupButton>
                    <Text style={{textAlign :'center'}}>
                        OR
                    </Text>
                    <LoginButton variant="contained" onClick={()=>{
                        togglesignup();
                    }}>Already have an account</LoginButton>
                </Wrapper>

                }
            </Box>
        </Component>
    )
}

export default Login;