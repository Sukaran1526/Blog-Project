import express from "express"
import { signupUser, loginUser } from "../controllers/user_controller.js";
import uploadImage, { getImage } from "../controllers/image_controller.js";
import { createPost ,getAllPosts,getPost,updatePost,deletePost} from "../controllers/post_controller.js"; 
import upload from "../utils/upload.js"
import { newComment,getComments,deleteComment } from "../controllers/comment_controller.js";
import { authenticateToken } from "../controllers/jwt_controller.js";
const router = express.Router();

router.post('/signup', signupUser);
router.post('/login', loginUser);
router.post('/file/upload', upload.single('file'), uploadImage);
router.get('/file/:id', getImage);
router.post('/create',authenticateToken, createPost)
router.get('/posts',authenticateToken,getAllPosts);
router.get('/post/:id',authenticateToken,getPost)
router.put('/update/:id',authenticateToken,updatePost);
router.delete('/delete/:id',authenticateToken,deletePost);
router.post('/comment',authenticateToken,newComment);
router.get('/comments/:id',authenticateToken,getComments);
router.delete('/comment/delete/:id',authenticateToken,deleteComment);

export default router;