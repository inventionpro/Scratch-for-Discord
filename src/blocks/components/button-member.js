import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { Types } from '../types.js';

const blockName = 'comp_button_member';
const blockData = {
  message0: '%{BKY_COMP_BUTTON_MEMBER}',
  colour: '#187795',
  output: Types.Member,
  tooltip: '%{BKY_COMP_BUTTON_MEMBER_TOOLTIP}'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = () => {
  return ['interaction.member', javascriptGenerator.ORDER_NONE];
};
