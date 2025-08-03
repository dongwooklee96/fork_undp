import React, { useContext, useEffect, useState, useReducer } from "react";

import { PhoenixSocketContext } from "./phoenixSocketContext";

export const useChannel = (channleTopic, reducer, initialState) => {
  const socket = useContext(PhoenixSocketContext);
  const [state, dispatch] = useReducer(reducer, initialState);
  const [broadcast, setBroadcast] = useState(mustJoinChannelWarning);

  useEffect(
    () => joinChannel(socket, channleTopic, dispatch, setBroadcast),
    [channleTopic],
  );

  return [state, broadcast];
};

const joinChannel = (socket, channelTopic, dispatch, setBroadcast) => {
  const channel = socket.channel(channelTopic, { client: "browser" });

  channel.onMessage = (event, payload) => {
    dispatch({ event, payload });
    return payload;
  };

  channel
    .join()
    .receive("ok", ({ message }) =>
      console.log("successfully joined channel", message || ""),
    )
    .receive("error", ({ reason }) =>
      console.error("failed to join channel", reason),
    );

  setBroadcast(() => channel.push.bind(channel));

  return () => {
    channel.leave();
  };
};

const mustJoinChannelWarning = () => () =>
  console.error(
    `useChannel broadcast function cannot be invoked before the channel has been joined`,
  );
