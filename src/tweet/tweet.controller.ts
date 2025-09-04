import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { TweetService } from './tweet.service';
import { CreateTweetDto } from './dtos/create-tweet.dto';

@Controller('tweet')
export class TweetController {

    constructor(private readonly tweetService:TweetService){}

    @Get()
    getTweet(){
   
        return this.tweetService.getTweets()

    }

    @Get("profile/:id")
    getUserTweetProfile(@Param('id',ParseIntPipe) id:number){
        return this.tweetService.getUserTweetProfile(id)
    }

    @Post()
    postTweet(@Body() tweet:CreateTweetDto){
  return this.tweetService.postTweet(tweet)
    }
}
