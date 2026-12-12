import { PostsService } from './posts.service';
import {describe, beforeEach, it, expect} from '@jest/globals'

describe('PostsService', () => {
  let postsService: PostsService;

  beforeEach(() => {
    postsService = new PostsService();
  });

  describe('.findMany', () => {
    const posts = [
      {text: 'Post 1'},
      {text: 'Post 2'},
      {text: 'Post 3'},
      {text: 'Post 4'},
    ];

    beforeEach(() => {
      posts.forEach((post) => postsService.create(post));
    });

    it('should return all posts if called without options', () => {
      // реализуйте тест-кейс
      expect(postsService.findMany()).toMatchObject(posts)
    });

    it('should return correct posts for skip and limit options', () => {
      // реализуйте тест-кейс
      const skip = 1;
      const limit = 1;
      expect(postsService.findMany({skip, limit})).toMatchObject([{text: 'Post 2'}]);
    });

    it('should return correct posts for skip options', () => {
      const skip = 1;
      expect(postsService.findMany({skip})).toMatchObject([{text: 'Post 2'}, {text: 'Post 3'},{text: 'Post 4'},])
    });

    it('should return correct posts for limit options', () => {
      const limit = 1;
      expect(postsService.findMany({limit})).toMatchObject([{text: 'Post 1'}])
    });
    // реализуйте недостающие тест-кейсы
  });
});