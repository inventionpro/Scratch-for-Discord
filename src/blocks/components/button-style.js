import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { Types } from '../types.js';

const blockName = 'comp_button_style';
const blockData = {
  message0: '%{BKY_COMP_BUTTON_STYLE}',
  args0: [
    {
      type: 'field_dropdown',
      name: 'STYLE',
      options: [
        ['%{BKY_COMP_BUTTON_STYLE_PRIMARY}', 'Primary'],
        ['%{BKY_COMP_BUTTON_STYLE_SECONDARY}', 'Secondary'],
        ['%{BKY_COMP_BUTTON_STYLE_SUCCESS}', 'Success'],
        ['%{BKY_COMP_BUTTON_STYLE_DANGER}', 'Danger'],
        ['%{BKY_COMP_BUTTON_STYLE_LINK}', 'Link']
        // TODO: Add premium buttons
        //['%{COMP_BUTTON_STYLE_PREMIUM}', 'Premium']
      ]
    }
  ],
  output: Types.ButtonStyle,
  colour: '#1F53B5',
  tooltip: '%{BKY_COMP_BUTTON_STYLE_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference#button'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_style = block.getFieldValue('STYLE');
  return [`Discord.ButtonStyle.${value_style}`, javascriptGenerator.ORDER_ATOMIC];
};
