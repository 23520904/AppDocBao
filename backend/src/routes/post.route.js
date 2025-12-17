import express from "express";
import { authorize, protectRoute } from "../middlewares/auth.middlewares.js";
import {
  addComment,
  deleteComment,
  getComments,
  getFeaturedPosts,
  getPost,
  getPosts,
  searchPost,
  switchLike,
} from "../controllers/post.controller.js";

const router = express.Router();

//POST INTERACTION
/**
 * @route   POST /api/posts/:postId/like
 * @desc    Thích hoặc Bỏ thích (Toggle) một bài viết
 * @access  Private
 */
router.post("/:postId/like", protectRoute, switchLike);

//POST COMMENT
/**
 * @route   POST /api/posts/:postId/comments
 * @desc    Thêm một bình luận mới (hoặc reply)
 * @access  Private
 */
router.post("/:postId/comments", protectRoute, addComment);

/**
 * @route   GET /api/posts/:postId/comments
 * @desc    Lấy tất cả bình luận của một bài viết
 * @access  Public
 */
router.get("/:postId/comments", protectRoute, getComments);

/**
 * @route   DELETE /api/posts/:postId/comments/:commentId
 * @desc    Xóa một bình luận (chỉ chủ sở hữu hoặc admin)
 * @access  Private
 */
router.delete(
  "/:postId/comments/:commentId",
  protectRoute,
  authorize("admin", "author"),
  deleteComment
);

/**
 * @route   GET /api/posts/:slug
 * @desc    Lay bai viet
 *  @access  public
 */
router.get("/:slug", getPost);

/**
 * @route   GET /api/posts
 * @desc    Lấy danh sách bài viết - body: page = 1, limit = 10, category, source -- page la bo qua so luong ban ghi tron csdl, limit la so luong ban ghi 1 lan truy van
 *  @access  public
 */
router.get("/", getPosts);
/**
 * @route   GET /api/posts/search
 * @desc    Tìm kiếm bài viết (dùng Text Index)
 * @access  Public\
 * @body  q, limit -- q la key con limit la so luong ket qua tra ve
 */
router.get("/search", searchPost);

/**
 * @route   GET /api/posts/featured
 * @desc    Lấy danh sách bài viết nổi bật
 * @access  Public
 * @body limit -- sl ket qua tra ve
 */
router.get('/featured', getFeaturedPosts)

/**
 * @route   GET /api/public/posts/category/:categoryName
 * @desc    Lấy bài viết theo danh mục (category)
 * @access  Public
 */
export default router;
