import React from "react";
import NotificationCard from "./NotificationCard";

export default function NotificationItem({ item, onPress }) {
  return <NotificationCard item={item} onPress={onPress} />;
}
