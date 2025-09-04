import { Injectable } from '@nestjs/common';
import { CreateTweetDto } from './dtos/create-tweet.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tweet } from './tweet.entity';
import { UsersService } from 'src/users/users.service';


@Injectable()
export class TweetService {
  constructor(
    private readonly userService:UsersService,
    @InjectRepository(Tweet)
    private readonly tweetRepository:Repository<Tweet>){}


    public async postTweet(tweetReceived:CreateTweetDto) {

        const user = await this.userService.getUserById(tweetReceived.userId)
        if(!user) return "try to register"

        //create tweet object
        let tweet = this.tweetRepository.create({...tweetReceived,user})
 
        tweet = await this.tweetRepository.save(tweet)
        return tweet
    }
   
   async getTweets() {
        const tweets = await this.tweetRepository.find()
   
        return tweets
    }

   async  getUserTweetProfile(id:number) {
        const user = await this.userService.getUserById(id)
        if(!user) return "user not found"


  // 3. Get all tweets by this user
  const tweets = await this.tweetRepository.find({
    where: { user: { id: user.id } }, 
    order: { createdAt: 'DESC'}
  });
  if(tweets.length===0) return "no tweets found for this user"
        return tweets
    }
}
