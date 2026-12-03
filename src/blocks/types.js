export const Types = {
  // Base
  Any: null,
  String: ['String'],
  Number: ['Number'],
  Boolean: ['Boolean'],
  Array: ['Array'],

  // Extended
  Date: ['Date'],
  Color: ['Colour'],
  Object: ['Object'],
  Collection: ['Collection'], // Also known as: Map
  RegEx: ['Regex'],

  // Discord
  User: ['User'],
  Member: ['Member'],
  UserResolve: ['String', 'Member', 'User'],
  Emoji: ['Emoji'],
  Sticker: ['Sticker'],
  Embed: ['Embed'],
  Message: ['Message'],
  MessagePayload: ['Embed', 'ComponentsV2'],
  MessageContent: ['String', 'Number', 'Embed', 'ComponentsV2'],
  Webhook: ['Webhook'],
  Channel: ['Channel'],
  Role: ['Role'],
  Invite: ['Invite'],
  Server: ['Server'],

  // Components
  ComponentsV2: ['ComponentsV2'],
  ActionRow: ['ActionRow'],
  Button: ['Button'],
  ButtonStyle: ['ButtonStyle']
};

export function T(...args) {
  return args.flat(Infinity);
}
