import {Box,TextareaAutosize,Button,styled} from '@mui/material';
import {useState,useContext,useEffect} from 'react';
import { DataContext } from '../../context/DataProvider';
import {API} from '../../service/api'
import Comment from './single_comment';
const Container=styled(Box)`
    margin-top:100px;
    display:flex;
`

const Image=styled('img')({
    width:50,
    height:50,
    borderRadius:'50%'
})

const StyledTextArea=styled(TextareaAutosize)`
    width:100%;
    height:100px;
    margin:0 20px;
`

const initialValues={
    name:'',
    postId:'',
    comments:'',
    date:new Date()
}

export const Comments=({post})=>{

    const url='https://static.thenounproject.com/png/12017-200.png'

    const {account}=useContext(DataContext)
    const [comment,setcomment]=useState(initialValues);
    const [comments,setcomments]=useState([]);
    const [toggle,setToggle]=useState(false);   

    useEffect(()=>{
        if(!post?._id) return; // wait for post id to be available before calling API

        const getData=async()=>{
            let response=await API.getAllcomments(post._id);
            if(response.isSuccess){
                setcomments(response.data);
            }
        }
        getData();
    },[post,toggle])

    const handleChange=(e)=>{
        setcomment({
            ...comment,
            name:account.username,
            postId:post._id,
            comments:e.target.value
        })
    }

    

    const addComment=async(e)=>{
        if(!comment.postId || !comment.comments.trim()) return; // avoid empty/invalid submits

        let response=await API.newComment(comment)
        if(response.isSuccess){
            setcomment(initialValues)
        }
        setToggle(prev=>!prev);
    }
    return (
        <Box>
            <Container>
                <Image src={url} alt="dp"/>
                <StyledTextArea
                    minRows={5}
                    placeholder="What's on your mind"
                    value={comment.comments}
                    onChange={(e)=>handleChange(e)}

                />
                <Button variant="contained" size="medium" style={{height:40}}
                 onClick={(e)=>addComment(e)} >
                    Post
                </Button>
            </Container>
            <Box>
                {
                    comments && comments.length>0 && comments.map(comment=>(
                        <Comment comment={comment} setToggle={setToggle}/>
                    ))
                }
            </Box>
        </Box>
    )
}