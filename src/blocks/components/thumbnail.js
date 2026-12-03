import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { Types } from '../types.js';
import { registerRestrictions } from '../../restrictions.js';

const blockName = 'comp_thumbnail';
const blockData = {
  message0: '%{BKY_COMP_THUMBNAIL}',
  args0: [
    {
      type: 'input_dummy'
    },
    {
      type: 'input_value',
      name: 'URL',
      check: Types.String
    },
    {
      type: 'input_value',
      name: 'DESC',
      check: Types.String
    },
    {
      type: 'input_value',
      name: 'SPOILER',
      check: Types.Boolean
    }
  ],
  inputsInline: false,
  previousStatement: null,
  nextStatement: null,
  colour: '#2361d3',
  tooltip: '%{BKY_COMP_SELECT_OPTION_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference#thumbnail'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_url = javascriptGenerator.valueToCode(block, 'URL', javascriptGenerator.ORDER_ATOMIC);
  let value_desc = javascriptGenerator.valueToCode(block, 'DESC', javascriptGenerator.ORDER_ATOMIC);
  let value_spoiler = javascriptGenerator.valueToCode(block, 'SPOILER', javascriptGenerator.ORDER_ATOMIC);
  return `new Discord.ThumbnailBuilder()
  .setURL(${value_url})${value_desc ? `\n  .setDescription(${value_desc})` : ''}${value_spoiler ? `\n  .setSpoiler(${value_spoiler})` : ''},`;
};

registerRestrictions(blockName, [
  {
    type: 'notempty',
    message: 'COMP_THUMBNAIL_EMPTY',
    types: ['URL']
  }
]);
