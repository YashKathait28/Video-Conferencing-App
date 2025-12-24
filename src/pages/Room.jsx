import React from 'react'
import {useParams} from 'react-router-dom'
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";


const Room = () => {
    const {id} = useParams()
    const roomId = id 

    let meeting = async (element) => {
        const appID = 37344161  
        const serverSecret = "d5285faaddae90d3ea5f15c2df14b7ca"
        const kitToken =  ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret, roomId, Date.now().toString(),"VidApp");
        const zp = ZegoUIKitPrebuilt.create(kitToken);

        // start the call
 zp.joinRoom({
        container: element,
        sharedLinks: [
          {
            name: 'Your Personal link',
            url:
             window.location.protocol + '//' + 
             window.location.host + window.location.pathname +
              '?roomID=' +
              roomId,
          },
        ],
        scenario: {
         mode: ZegoUIKitPrebuilt.VideoConference,
        },
   });
    }

    return (
    <div
      className="myCallContainer"
      ref={meeting}
      style={{ width: '100vw', height: '100vh' }}
    ></div>
  );

}

export default Room