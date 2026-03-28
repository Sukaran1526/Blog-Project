import { useContext } from 'react';
import {Box, Typography,styled} from '@mui/material';
import  {Delete} from '@mui/icons-material';
import { DataContext } from '../../context/DataProvider';
import {API} from '../../service/api'
const Container=styled(Box)`
    margin-top:30px;
    background:#F5F5F5;
    padding:10px;
`

const Component=styled(Box)`
    display:flex;
    margin-bottom:5px;
`

const Name=styled(Typography)`
    font-weight:600;
    margin-right:20px;
    font-size:18px;
`

const Styleddate=styled(Typography)`
    color:#878787;
    font-size:14px;
`

const Deleteicon=styled(Delete)`
    margin-left:auto;
`


const Comment=({comment,setToggle})=>{

    const removeComment=async ()=>{
        let response=await API.deleteComment(comment._id);
        if(response.isSuccess){
            setToggle(prev=>!prev);
        }
    }
    const {account}=useContext(DataContext);
    return (
        <Container>
            <Component>
                <Name>{comment.name}</Name>
                <Styleddate>{new Date(comment.date).toDateString()}</Styleddate>
                {comment.name===account.username && <Deleteicon onClick={removeComment}/>}
            </Component>
            <Box>
                <Typography>
                    {comment.comments}
                </Typography>
            </Box>
        </Container>
    )
}

export default Comment;