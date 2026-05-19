import React from 'react';
import {useState,useEffect} from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Text,SafeAreaView,View,TouchableOpacity} from 'react-native';
import Title from './components/title'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';
import globalStyle from './assets/styles/globalStyle';
import { FlatList } from 'react-native';
import UserStory from './components/UserStory/UserStory'
import UserPost from './components/UserPost/UserPost'

interface UserStoryType {
  firstName: string;
  id: number;
  profileImage: any;
}


interface UserPostType {
      firstName:string;
      lastName:string;
      location:string;
      likes:number;
      comments:number;
      booksmarks:number;
      profileImage:any
      id:number;
}
const App = () => {
  const userStories=[
    {
      firstName:'messi',
      id:1,
      profileImage:require('./assets/images/default_profile.png')
    },
    {
      firstName:'flight',
      id:2,
      profileImage:require('./assets/images/default_profile.png')
    },
    {
      firstName:'speed',
      id:3,
      profileImage:require('./assets/images/default_profile.png')
    },
    {
      firstName:'ronaldo_father',
      id:4,
      profileImage:require('./assets/images/default_profile.png')
    },
    {
      firstName:'messi',
      id:5,
      profileImage:require('./assets/images/default_profile.png')
    },
    {
      firstName:'messi',
      id:6,
      profileImage:require('./assets/images/default_profile.png')
    },
    {
      firstName:'messi',
      id:7,
      profileImage:require('./assets/images/default_profile.png')
    },
    {
      firstName:'messi',
      id:8,
      profileImage:require('./assets/images/default_profile.png')
    }];

  const userPosts=[
    {
      firstName:'Aliison',
      lastName:'Becker',
      location:'Boston,MA',
      likes:1201,
      comments:24,
      booksmarks:55,
      id:1,
      Image:require('./assets/images/default_post.png'),
            profileImage:require('./assets/images/default_profile.png')


    },
    {
      firstName:'Jenifer',
      lastName:'Wickson',
      location:'Boston,MA',
      likes:101,
      comments:14,
      booksmarks:45,
      id:2,
            Image:require('./assets/images/default_post.png'),
                  profileImage:require('./assets/images/default_profile.png')


    },
    {
      firstName:'Saneen',
      lastName:'K',
      location:'Dubai',
      likes:121,
      comments:14,
      booksmarks:35,
      id:3,           
      Image:require('./assets/images/default_post.png'),
      profileImage:require('./assets/images/default_profile.png')

    },
     {
      firstName:'Rohendhar',
      lastName:'LNU',
      location:'India',
      likes:200,
      comments:54,
      booksmarks:15,
      id:4,
      Image:require('./assets/images/default_post.png'),
            profileImage:require('./assets/images/default_profile.png')


    },
  ];

    const userStoriesPageSize=4;
    const [userStoriesCurrentPage,setUserStoriesCurrentPage]=useState(1);
    const [userStoriesRenderedData,setUserStoriesRenderedData]=useState<UserStoryType[]>([]);
    const [isLoadingUserStories,setIsLoadingStories]=useState(false);

    const userPostsPageSize=3;
    const [usePostsCurrentPage,setusePostsCurrentPage]=useState(1)
    const [userPostsRenderedData,setuserPostsRenderedData]=useState<UserPostType[]>([])
    const [isloadingUserPosts,setisloadingUserPosts]=useState(false);

    const pagination=(database,currentPage,pageSize)=>{

        const startIndex=(currentPage-1)*pageSize;
        const endIndex=startIndex+pageSize;
        if (startIndex>=database.length){
          return [];
        }

        return database.slice(startIndex,endIndex)
      }

    useEffect(()=>{
      setIsLoadingStories(true);
      const getInitialData=pagination(userStories,1,userStoriesPageSize);
      setUserStoriesRenderedData(getInitialData);
      setIsLoadingStories(false);
    },[]);
    
  return (
    <SafeAreaProvider>
    <SafeAreaView style={{flex:1,padding:20}}>
          <View 
          style={globalStyle.header}>
          <Title title={'Lets Explore'}/>
            <TouchableOpacity style={globalStyle.msgicon}>
            <FontAwesomeIcon icon={faEnvelope} size={32}></FontAwesomeIcon>
            <View style={globalStyle.mesaagecount}>
              <Text style={globalStyle.messageno}>2</Text>
            </View>
            </TouchableOpacity>
          </View>
          <View style={globalStyle.userStory}>
          <FlatList 
          showsHorizontalScrollIndicator={false}
          onEndReachedThreshold={0.5}
          onEndReached={()=>
          {
            if(isLoadingUserStories) {
              return;
            }
            setIsLoadingStories(true);
            const contentToAppend=pagination(userStories,userStoriesCurrentPage+1,userStoriesPageSize);
            if(contentToAppend.length>0)
            {
              setUserStoriesCurrentPage(userStoriesCurrentPage+1);
              setUserStoriesRenderedData((prev)=>[...prev,...contentToAppend]);
            }
            setIsLoadingStories(false)
            

          }
          }
          horizontal={true}
          data={userStoriesRenderedData} 
          renderItem={({item})=>
          <UserStory 
          key={item.id}
          firstName={item.firstName} 
          profileImage={item.profileImage}
/>}/> 
          </View>
          <View>
            <FlatList 
            data={userPosts} 
            renderItem={({item})=>(
              <View style={globalStyle.userPostcontainer}>
              <UserPost 
                  firstName={item.firstName}
                  lastName={item.lastName}
                  location={item.location}
                  likes={item.likes}
                  comments={item.comments}
                  booksmarks={item.booksmarks}
                  profileImage={item.profileImage}
                  Image={item.Image}
                  id={item.id}
            />
            </View>)}/>
          </View>
    </SafeAreaView>
    </SafeAreaProvider>
  );
};
 
export default App;