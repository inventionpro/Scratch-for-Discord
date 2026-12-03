import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { Types } from '../types.js';
import { registerRestrictions } from '../../restrictions.js';

const blockName = 'comp_button';
const blockData = {
  message0: '%{BKY_COMP_BUTTON}',
  args0: [
    {
      type: 'input_dummy'
    },
    {
      type: 'input_value',
      name: 'STYLE',
      check: Types.ButtonStyle
    },
    {
      type: 'input_value',
      name: 'ID',
      check: Types.String
    },
    {
      type: 'input_value',
      name: 'LABEL',
      check: Types.String
    },
    {
      type: 'input_value',
      name: 'EMOJI',
      check: Types.Emoji
    },
    {
      type: 'input_value',
      name: 'DISABLED',
      check: Types.Boolean
    },
    {
      type: 'input_value',
      name: 'URL',
      check: Types.String
    }
  ],
  inputsInline: false,
  previousStatement: null,
  nextStatement: null,
  colour: '#1F53B5',
  tooltip: '%{BKY_COMP_BUTTON_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference#button'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_label = javascriptGenerator.valueToCode(block, 'LABEL', javascriptGenerator.ORDER_ATOMIC);
  let value_style = javascriptGenerator.valueToCode(block, 'STYLE', javascriptGenerator.ORDER_ATOMIC);
  let value_id = javascriptGenerator.valueToCode(block, 'ID', javascriptGenerator.ORDER_ATOMIC);
  let value_emoji = javascriptGenerator.valueToCode(block, 'EMOJI', javascriptGenerator.ORDER_ATOMIC);
  let value_disabled = javascriptGenerator.valueToCode(block, 'DISABLED', javascriptGenerator.ORDER_ATOMIC);
  let value_url = javascriptGenerator.valueToCode(block, 'URL', javascriptGenerator.ORDER_ATOMIC);
  return `new Discord.ButtonBuilder()
  .setLabel(${value_label})
  .setStyle(${value_style})${value_id ? `\n  .setCustomId(${value_id})` : ''}${value_emoji ? `\n  .setEmoji(${value_emoji})` : ''}${value_disabled ? `\n  .setDisabled(${value_disabled})` : ''}${value_url ? `\n  .setURL(${value_url})` : ''},`;
};

registerRestrictions(blockName, [
  {
    type: 'notempty',
    message: 'COMP_BUTTON_EMPTY',
    types: ['LABEL', 'STYLE']
  }
]);
