
import { useEffect,useState,useContext } from 'react';
import {Box, Typography,styled} from '@mui/material';
import {useParams} from 'react-router-dom';
import {API} from '../../service/api';
import {Edit} from '@mui/icons-material';
import {Delete} from '@mui/icons-material';
import {DataContext} from '../../context/DataProvider';
import {Link,useNavigate} from 'react-router-dom';
import { Comments } from './comments';

const Container=styled(Box)(({theme})=>({
    margin: '50px 100px',
    [theme.breakpoints.down('md')]:{
        margin:0
    }
}))
    


const Image=styled('img')({
    width:'100%',
    height:'50vh',
    objectFit:'cover'
})

const Heading=styled(Typography)`
    font-size: 38px;
    font-weight: 600;
    text-align: center;
    margin: 50px 0 10px 0;
`

const Editicon=styled(Edit)`
    margin:5px;
    padding:5px;
    border:1px solid #878787;
    border-radius:10px;
`

const Deleteicon=styled(Delete)`
    margin:5px;
    padding:5px;
    border:1px solid #878787;
    border-radius:10px;
`

const Author=styled(Box)`
    color:#878787;
    display:flex;
    margin:20px 0;
`

const Detailview=()=>{
    const [post,setpost]=useState({});
    const {id}=useParams();
    const {account}=useContext(DataContext);        
    const navigate=useNavigate();
    useEffect(()=>{
        const fetchData=async()=>{
            let response=await API.getPostById(id);
            if(response.isSuccess){
                setpost(response.data);
            }
        }
        fetchData();
    },[])

    const url= post.picture? post.picture :'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=752&q=80'

    const deleteBlog=async()=>{
        let response=await API.deletePost(post._id);
        if(response.isSuccess){
            navigate('/');
        }
    }
    return (
        <Container>
            
            <Image src={url} alt="BLOG"/>

            <Box style={{float:'right'}}>
                {
                    account.username === post.username &&
                    <>
                        <Link to={`/update/${post._id}`}><Editicon color='primary'/></Link>
                        <Deleteicon onClick={()=>deleteBlog()} color='error'/>                     
                    </>
                }

            </Box>
            <Heading>{post.title}</Heading>
            <Author>
                <Typography>Author:<Box component="span" style={{fontWeight:600}}>{post.username}</Box></Typography>
                <Typography style={{marginLeft:'auto'}}>{new Date(post.createdDate).toDateString() }</Typography>
            </Author>

            <Typography>{post.description}</Typography> 
            <Comments post={post}/>

        </Container>
    )
}

export default Detailview;