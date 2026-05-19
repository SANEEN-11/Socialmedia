import React from "react";
import PropTypes from 'prop-types';
import { View,Text,Image } from 'react-native';
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faEllipsisH } from "@fortawesome/free-solid-svg-icons";
import style from './style'

const UserPost=props=>{
  return (
  
  <View style={style.user}>
    <View style={{flexDirection:'row'}}>
    <Image source={props.profileImage} stule></Image>

    <View style={style.userTextContainer}>
    <Text>{props.firstName} {props.lastName}</Text>
        <Text style={style.location}>{props.location}</Text>
    </View>
    </View>
    <FontAwesomeIcon icon={faEllipsisH}/>
  </View>

  );
};







UserPost.propTypes={

      firstName:PropTypes.string.isRequired,
      lastName:PropTypes.string.isRequired,
      location:PropTypes.string.isRequired,
      likes:PropTypes.number.isRequired,
      comments:PropTypes.number.isRequired,
      booksmarks:PropTypes.number.isRequired,
      id:PropTypes.number.isRequired,
      profileImage:PropTypes.any.isRequired,
      Image:PropTypes.any.isRequired
};

export default UserPost;